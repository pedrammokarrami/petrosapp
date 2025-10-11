// Figma Design Tokens Integration
// Fetches design tokens from Figma API

export interface FigmaToken {
  name: string;
  value: string;
  type: 'color' | 'spacing' | 'typography' | 'borderRadius' | 'shadow';
  description?: string;
}

export interface FigmaFile {
  name: string;
  lastModified: string;
  thumbnailUrl: string;
  version: string;
}

export interface FigmaNode {
  id: string;
  name: string;
  type: string;
  fills?: any[];
  effects?: any[];
  absoluteBoundingBox?: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
}

class FigmaTokensService {
  private apiToken: string;
  private baseUrl = 'https://api.figma.com/v1';

  constructor(token: string) {
    this.apiToken = token;
  }

  async fetchFile(fileKey: string): Promise<any> {
    try {
      const response = await fetch(`${this.baseUrl}/files/${fileKey}`, {
        headers: {
          'X-Figma-Token': this.apiToken,
        },
      });

      if (!response.ok) {
        throw new Error(`Failed to fetch Figma file: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error fetching Figma file:', error);
      throw error;
    }
  }

  async fetchImages(fileKey: string, nodeIds: string[]): Promise<Record<string, string>> {
    try {
      const nodeIdsParam = nodeIds.join(',');
      const response = await fetch(
        `${this.baseUrl}/images/${fileKey}?ids=${nodeIdsParam}&format=png&scale=2`,
        {
          headers: {
            'X-Figma-Token': this.apiToken,
          },
        }
      );

      if (!response.ok) {
        throw new Error(`Failed to fetch Figma images: ${response.statusText}`);
      }

      const data = await response.json();
      return data.images || {};
    } catch (error) {
      console.error('Error fetching Figma images:', error);
      throw error;
    }
  }

  extractTokensFromFile(fileData: any): FigmaToken[] {
    const tokens: FigmaToken[] = [];

    const extractFromNode = (node: any, path: string = ''): void => {
      if (!node) return;

      const nodePath = path ? `${path}/${node.name}` : node.name;

      // Extract color tokens
      if (node.fills && Array.isArray(node.fills)) {
        node.fills.forEach((fill: any) => {
          if (fill.type === 'SOLID' && fill.color) {
            const color = fill.color;
            const hex = this.rgbToHex(color.r, color.g, color.b);
            
            tokens.push({
              name: `${nodePath}-color`,
              value: hex,
              type: 'color',
              description: `Color from ${nodePath}`,
            });
          }
        });
      }

      // Extract spacing tokens from bounding box
      if (node.absoluteBoundingBox) {
        const { width, height } = node.absoluteBoundingBox;
        
        if (width > 0) {
          tokens.push({
            name: `${nodePath}-width`,
            value: `${width}px`,
            type: 'spacing',
            description: `Width from ${nodePath}`,
          });
        }
        
        if (height > 0) {
          tokens.push({
            name: `${nodePath}-height`,
            value: `${height}px`,
            type: 'spacing',
            description: `Height from ${nodePath}`,
          });
        }
      }

      // Extract border radius
      if (node.cornerRadius !== undefined) {
        tokens.push({
          name: `${nodePath}-radius`,
          value: `${node.cornerRadius}px`,
          type: 'borderRadius',
          description: `Border radius from ${nodePath}`,
        });
      }

      // Extract shadow effects
      if (node.effects && Array.isArray(node.effects)) {
        node.effects.forEach((effect: any, index: number) => {
          if (effect.type === 'DROP_SHADOW' || effect.type === 'INNER_SHADOW') {
            const shadowValue = this.formatShadow(effect);
            tokens.push({
              name: `${nodePath}-shadow-${index}`,
              value: shadowValue,
              type: 'shadow',
              description: `Shadow from ${nodePath}`,
            });
          }
        });
      }

      // Recursively process child nodes
      if (node.children && Array.isArray(node.children)) {
        node.children.forEach((child: any) => {
          extractFromNode(child, nodePath);
        });
      }
    };

    // Process the document
    if (fileData.document) {
      extractFromNode(fileData.document);
    }

    return tokens;
  }

  private rgbToHex(r: number, g: number, b: number): string {
    const toHex = (n: number) => {
      const hex = Math.round(n * 255).toString(16);
      return hex.length === 1 ? '0' + hex : hex;
    };
    
    return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
  }

  private formatShadow(effect: any): string {
    const { offset, radius, color } = effect;
    const alpha = color ? Math.round(color.a * 255) : 0;
    const colorHex = color ? this.rgbToHex(color.r, color.g, color.b) : '#000000';
    
    return `${offset?.x || 0}px ${offset?.y || 0}px ${radius || 0}px rgba(${alpha}, ${alpha}, ${alpha}, ${color?.a || 0})`;
  }

  // Convert Figma tokens to CSS variables
  generateCSSFromTokens(tokens: FigmaToken[]): string {
    let css = ':root {\n';
    
    tokens.forEach(token => {
      const cssVarName = `--${token.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`;
      css += `  ${cssVarName}: ${token.value};\n`;
    });
    
    css += '}\n';
    return css;
  }

  // Convert Figma tokens to Tailwind config
  generateTailwindConfig(tokens: FigmaToken[]): any {
    const config: any = {
      theme: {
        extend: {
          colors: {},
          spacing: {},
          borderRadius: {},
          boxShadow: {},
        },
      },
    };

    tokens.forEach(token => {
      const cleanName = token.name.toLowerCase().replace(/[^a-z0-9]/g, '-');
      
      switch (token.type) {
        case 'color':
          if (cleanName.includes('primary')) {
            config.theme.extend.colors.primary = config.theme.extend.colors.primary || {};
            const shade = this.extractShade(cleanName) || '500';
            config.theme.extend.colors.primary[shade] = token.value;
          } else if (cleanName.includes('secondary')) {
            config.theme.extend.colors.secondary = config.theme.extend.colors.secondary || {};
            const shade = this.extractShade(cleanName) || '500';
            config.theme.extend.colors.secondary[shade] = token.value;
          } else {
            config.theme.extend.colors[cleanName] = token.value;
          }
          break;
        
        case 'spacing':
          config.theme.extend.spacing[cleanName] = token.value;
          break;
        
        case 'borderRadius':
          config.theme.extend.borderRadius[cleanName] = token.value;
          break;
        
        case 'shadow':
          config.theme.extend.boxShadow[cleanName] = token.value;
          break;
      }
    });

    return config;
  }

  private extractShade(name: string): string | null {
    const match = name.match(/(\d+)$/);
    return match ? match[1] : null;
  }
}

// Export singleton instance
export const figmaTokensService = new FigmaTokensService(
  process.env.FIGMA_API_TOKEN || ''
);

// Utility functions for easy token fetching
export async function fetchFigmaTokens(fileKey: string): Promise<FigmaToken[]> {
  const fileData = await figmaTokensService.fetchFile(fileKey);
  return figmaTokensService.extractTokensFromFile(fileData);
}

export async function generateDesignTokens(fileKey: string): Promise<{
  css: string;
  tailwind: any;
  tokens: FigmaToken[];
}> {
  const tokens = await fetchFigmaTokens(fileKey);
  const css = figmaTokensService.generateCSSFromTokens(tokens);
  const tailwind = figmaTokensService.generateTailwindConfig(tokens);
  
  return { css, tailwind, tokens };
}
