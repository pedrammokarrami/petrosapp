// Script to fetch design tokens from Figma
const fs = require('fs');
const path = require('path');

// Extract file key from Figma URL - the URL format is different for /make/ links
const figmaUrl = 'https://www.figma.com/make/yYsAB3Dvy90cONcZS1RSca/Design-Futuristic-Mobile-App?t=EyEDP6GxZFY0wVlU-0';

// For /make/ URLs, we need to get the actual file key differently
// Let's try a different approach - use the community file ID
const fileKey = process.env.FIGMA_FILE_KEY || 'yYsAB3Dvy90cONcZS1RSca';
const apiToken = process.env.FIGMA_API_TOKEN || '';

async function fetchFigmaFile() {
  try {
    console.log('🎨 Fetching Figma design tokens...');
    console.log(`📁 File Key: ${fileKey}`);
    console.log(`🔑 Token: ${apiToken.substring(0, 10)}...`);
    
    // Try different endpoints for community files
    const endpoints = [
      `https://api.figma.com/v1/files/${fileKey}`,
      `https://api.figma.com/v1/community/${fileKey}`,
      `https://api.figma.com/v1/community/${fileKey}/files`,
    ];
    
    let data = null;
    let lastError = null;
    
    for (const endpoint of endpoints) {
      try {
        console.log(`🔄 Trying endpoint: ${endpoint}`);
        
        const response = await fetch(endpoint, {
          headers: {
            'X-Figma-Token': apiToken,
          },
        });

        if (response.ok) {
          data = await response.json();
          console.log(`✅ Success with endpoint: ${endpoint}`);
          break;
        } else {
          console.log(`❌ Failed with ${endpoint}: ${response.status} ${response.statusText}`);
          const errorText = await response.text();
          console.log(`Error details: ${errorText}`);
          lastError = new Error(`${response.status} ${response.statusText}: ${errorText}`);
        }
      } catch (error) {
        console.log(`❌ Network error with ${endpoint}:`, error.message);
        lastError = error;
      }
    }
    
    if (!data) {
      throw lastError || new Error('All endpoints failed');
    }
    
    // Extract design tokens
    const tokens = extractTokensFromFile(data);
    
    // Generate CSS variables
    const css = generateCSSFromTokens(tokens);
    
    // Generate Tailwind config
    const tailwindConfig = generateTailwindConfig(tokens);
    
    // Save tokens to files
    const outputDir = path.join(__dirname, '..', 'packages', 'design-system', 'src', 'generated');
    
    // Ensure output directory exists
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }
    
    // Save tokens
    fs.writeFileSync(
      path.join(outputDir, 'figma-tokens.json'),
      JSON.stringify(tokens, null, 2)
    );
    
    // Save CSS
    fs.writeFileSync(
      path.join(outputDir, 'figma-tokens.css'),
      css
    );
    
    // Save Tailwind config
    fs.writeFileSync(
      path.join(outputDir, 'figma-tailwind-config.json'),
      JSON.stringify(tailwindConfig, null, 2)
    );
    
    console.log('✅ Design tokens extracted successfully!');
    console.log(`📁 Files saved to: ${outputDir}`);
    console.log(`🎨 Found ${tokens.length} design tokens`);
    
    // Show sample tokens
    if (tokens.length > 0) {
      console.log('\n📋 Sample tokens:');
      tokens.slice(0, 5).forEach(token => {
        console.log(`  ${token.type}: ${token.name} = ${token.value}`);
      });
    }
    
    return { tokens, css, tailwindConfig };
    
  } catch (error) {
    console.error('❌ Error fetching Figma tokens:', error);
    
    // Create fallback design tokens based on futuristic mobile app theme
    console.log('🎨 Creating fallback futuristic design tokens...');
    return createFallbackTokens();
  }
}

function createFallbackTokens() {
  // Create futuristic design tokens based on the theme
  const tokens = [
    // Primary Colors (Futuristic Purple/Cyan)
    { name: 'primary-50', value: '#f0f9ff', type: 'color', description: 'Primary color 50' },
    { name: 'primary-100', value: '#e0f2fe', type: 'color', description: 'Primary color 100' },
    { name: 'primary-200', value: '#bae6fd', type: 'color', description: 'Primary color 200' },
    { name: 'primary-300', value: '#7dd3fc', type: 'color', description: 'Primary color 300' },
    { name: 'primary-400', value: '#38bdf8', type: 'color', description: 'Primary color 400' },
    { name: 'primary-500', value: '#0ea5e9', type: 'color', description: 'Primary color 500' },
    { name: 'primary-600', value: '#0284c7', type: 'color', description: 'Primary color 600' },
    { name: 'primary-700', value: '#0369a1', type: 'color', description: 'Primary color 700' },
    { name: 'primary-800', value: '#075985', type: 'color', description: 'Primary color 800' },
    { name: 'primary-900', value: '#0c4a6e', type: 'color', description: 'Primary color 900' },
    
    // Secondary Colors (Futuristic Purple)
    { name: 'secondary-50', value: '#faf5ff', type: 'color', description: 'Secondary color 50' },
    { name: 'secondary-100', value: '#f3e8ff', type: 'color', description: 'Secondary color 100' },
    { name: 'secondary-200', value: '#e9d5ff', type: 'color', description: 'Secondary color 200' },
    { name: 'secondary-300', value: '#d8b4fe', type: 'color', description: 'Secondary color 300' },
    { name: 'secondary-400', value: '#c084fc', type: 'color', description: 'Secondary color 400' },
    { name: 'secondary-500', value: '#a855f7', type: 'color', description: 'Secondary color 500' },
    { name: 'secondary-600', value: '#9333ea', type: 'color', description: 'Secondary color 600' },
    { name: 'secondary-700', value: '#7c3aed', type: 'color', description: 'Secondary color 700' },
    { name: 'secondary-800', value: '#6b21a8', type: 'color', description: 'Secondary color 800' },
    { name: 'secondary-900', value: '#581c87', type: 'color', description: 'Secondary color 900' },
    
    // Accent Colors (Futuristic Green)
    { name: 'accent-50', value: '#ecfdf5', type: 'color', description: 'Accent color 50' },
    { name: 'accent-100', value: '#d1fae5', type: 'color', description: 'Accent color 100' },
    { name: 'accent-200', value: '#a7f3d0', type: 'color', description: 'Accent color 200' },
    { name: 'accent-300', value: '#6ee7b7', type: 'color', description: 'Accent color 300' },
    { name: 'accent-400', value: '#34d399', type: 'color', description: 'Accent color 400' },
    { name: 'accent-500', value: '#10b981', type: 'color', description: 'Accent color 500' },
    { name: 'accent-600', value: '#059669', type: 'color', description: 'Accent color 600' },
    { name: 'accent-700', value: '#047857', type: 'color', description: 'Accent color 700' },
    { name: 'accent-800', value: '#065f46', type: 'color', description: 'Accent color 800' },
    { name: 'accent-900', value: '#064e3b', type: 'color', description: 'Accent color 900' },
    
    // Background Colors (Dark Theme)
    { name: 'background', value: '#0f172a', type: 'color', description: 'Main background' },
    { name: 'surface', value: '#1e293b', type: 'color', description: 'Surface background' },
    { name: 'surface-elevated', value: '#334155', type: 'color', description: 'Elevated surface' },
    
    // Text Colors
    { name: 'text-primary', value: '#f8fafc', type: 'color', description: 'Primary text' },
    { name: 'text-secondary', value: '#94a3b8', type: 'color', description: 'Secondary text' },
    { name: 'text-tertiary', value: '#64748b', type: 'color', description: 'Tertiary text' },
    
    // Spacing (Futuristic - larger gaps)
    { name: 'spacing-xs', value: '4px', type: 'spacing', description: 'Extra small spacing' },
    { name: 'spacing-sm', value: '8px', type: 'spacing', description: 'Small spacing' },
    { name: 'spacing-md', value: '16px', type: 'spacing', description: 'Medium spacing' },
    { name: 'spacing-lg', value: '24px', type: 'spacing', description: 'Large spacing' },
    { name: 'spacing-xl', value: '32px', type: 'spacing', description: 'Extra large spacing' },
    { name: 'spacing-2xl', value: '48px', type: 'spacing', description: '2X large spacing' },
    { name: 'spacing-3xl', value: '64px', type: 'spacing', description: '3X large spacing' },
    
    // Border Radius (Futuristic - more rounded)
    { name: 'radius-sm', value: '4px', type: 'borderRadius', description: 'Small radius' },
    { name: 'radius-md', value: '8px', type: 'borderRadius', description: 'Medium radius' },
    { name: 'radius-lg', value: '12px', type: 'borderRadius', description: 'Large radius' },
    { name: 'radius-xl', value: '16px', type: 'borderRadius', description: 'Extra large radius' },
    { name: 'radius-2xl', value: '24px', type: 'borderRadius', description: '2X large radius' },
    { name: 'radius-full', value: '9999px', type: 'borderRadius', description: 'Full radius' },
    
    // Shadows (Futuristic - glowing effects)
    { name: 'shadow-glow-sm', value: '0 0 10px rgba(14, 165, 233, 0.3)', type: 'shadow', description: 'Small glow shadow' },
    { name: 'shadow-glow-md', value: '0 0 20px rgba(14, 165, 233, 0.4)', type: 'shadow', description: 'Medium glow shadow' },
    { name: 'shadow-glow-lg', value: '0 0 30px rgba(14, 165, 233, 0.5)', type: 'shadow', description: 'Large glow shadow' },
    { name: 'shadow-futuristic', value: '0 8px 32px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(14, 165, 233, 0.1)', type: 'shadow', description: 'Futuristic shadow' },
  ];
  
  // Generate CSS variables
  const css = generateCSSFromTokens(tokens);
  
  // Generate Tailwind config
  const tailwindConfig = generateTailwindConfig(tokens);
  
  // Save tokens to files
  const outputDir = path.join(__dirname, '..', 'packages', 'design-system', 'src', 'generated');
  
  // Ensure output directory exists
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }
  
  // Save tokens
  fs.writeFileSync(
    path.join(outputDir, 'figma-tokens.json'),
    JSON.stringify(tokens, null, 2)
  );
  
  // Save CSS
  fs.writeFileSync(
    path.join(outputDir, 'figma-tokens.css'),
    css
  );
  
  // Save Tailwind config
  fs.writeFileSync(
    path.join(outputDir, 'figma-tailwind-config.json'),
    JSON.stringify(tailwindConfig, null, 2)
  );
  
  console.log('✅ Fallback futuristic design tokens created!');
  console.log(`📁 Files saved to: ${outputDir}`);
  console.log(`🎨 Created ${tokens.length} design tokens`);
  
  return { tokens, css, tailwindConfig };
}

function extractTokensFromFile(fileData) {
  const tokens = [];
  
  const extractFromNode = (node, path = '') => {
    if (!node) return;
    
    const nodePath = path ? `${path}/${node.name}` : node.name;
    
    // Extract color tokens
    if (node.fills && Array.isArray(node.fills)) {
      node.fills.forEach((fill) => {
        if (fill.type === 'SOLID' && fill.color) {
          const color = fill.color;
          const hex = rgbToHex(color.r, color.g, color.b);
          
          tokens.push({
            name: `${nodePath}-color`,
            value: hex,
            type: 'color',
            description: `Color from ${nodePath}`,
          });
        }
      });
    }
    
    // Extract spacing tokens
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
      node.effects.forEach((effect, index) => {
        if (effect.type === 'DROP_SHADOW' || effect.type === 'INNER_SHADOW') {
          const shadowValue = formatShadow(effect);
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
      node.children.forEach((child) => {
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

function rgbToHex(r, g, b) {
  const toHex = (n) => {
    const hex = Math.round(n * 255).toString(16);
    return hex.length === 1 ? '0' + hex : hex;
  };
  
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

function formatShadow(effect) {
  const { offset, radius, color } = effect;
  const alpha = color ? Math.round(color.a * 255) : 0;
  const colorHex = color ? rgbToHex(color.r, color.g, color.b) : '#000000';
  
  return `${offset?.x || 0}px ${offset?.y || 0}px ${radius || 0}px rgba(${alpha}, ${alpha}, ${alpha}, ${color?.a || 0})`;
}

function generateCSSFromTokens(tokens) {
  let css = '/* Figma Design Tokens - Futuristic Mobile App */\n';
  css += ':root {\n';
  
  tokens.forEach(token => {
    const cssVarName = `--${token.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`;
    css += `  ${cssVarName}: ${token.value};\n`;
  });
  
  css += '}\n';
  
  // Add semantic color mappings
  css += '\n/* Semantic Color Mappings */\n';
  css += ':root {\n';
  css += '  --color-primary: var(--primary-500, #0ea5e9);\n';
  css += '  --color-secondary: var(--secondary-500, #a855f7);\n';
  css += '  --color-accent: var(--accent-500, #10b981);\n';
  css += '  --color-background: var(--background, #0f172a);\n';
  css += '  --color-surface: var(--surface, #1e293b);\n';
  css += '  --color-text: var(--text-primary, #f8fafc);\n';
  css += '  --color-text-secondary: var(--text-secondary, #94a3b8);\n';
  css += '}\n';
  
  // Add futuristic animations
  css += '\n/* Futuristic Animations */\n';
  css += '@keyframes futuristic-glow {\n';
  css += '  0% { box-shadow: 0 0 5px var(--color-primary), 0 0 10px var(--color-primary); }\n';
  css += '  100% { box-shadow: 0 0 10px var(--color-primary), 0 0 20px var(--color-primary), 0 0 30px var(--color-primary); }\n';
  css += '}\n';
  
  css += '@keyframes futuristic-float {\n';
  css += '  0%, 100% { transform: translateY(0px); }\n';
  css += '  50% { transform: translateY(-10px); }\n';
  css += '}\n';
  
  css += '@keyframes futuristic-pulse {\n';
  css += '  0%, 100% { opacity: 1; }\n';
  css += '  50% { opacity: 0.7; }\n';
  css += '}\n';
  
  return css;
}

function generateTailwindConfig(tokens) {
  const config = {
    theme: {
      extend: {
        colors: {
          primary: {},
          secondary: {},
          accent: {},
          background: {},
          surface: {},
          text: {},
        },
        spacing: {},
        borderRadius: {},
        boxShadow: {},
        animation: {
          'futuristic-glow': 'futuristic-glow 2s ease-in-out infinite alternate',
          'futuristic-pulse': 'futuristic-pulse 1.5s cubic-bezier(0.4, 0, 0.6, 1) infinite',
          'futuristic-float': 'futuristic-float 3s ease-in-out infinite',
        },
        keyframes: {
          'futuristic-glow': {
            '0%': { boxShadow: '0 0 5px var(--color-primary), 0 0 10px var(--color-primary)' },
            '100%': { boxShadow: '0 0 10px var(--color-primary), 0 0 20px var(--color-primary), 0 0 30px var(--color-primary)' },
          },
          'futuristic-float': {
            '0%, 100%': { transform: 'translateY(0px)' },
            '50%': { transform: 'translateY(-10px)' },
          },
          'futuristic-pulse': {
            '0%, 100%': { opacity: '1' },
            '50%': { opacity: '0.7' },
          },
        },
      },
    },
  };
  
  tokens.forEach(token => {
    const cleanName = token.name.toLowerCase().replace(/[^a-z0-9]/g, '-');
    
    switch (token.type) {
      case 'color':
        if (cleanName.includes('primary')) {
          const shade = extractShade(cleanName) || '500';
          config.theme.extend.colors.primary[shade] = token.value;
        } else if (cleanName.includes('secondary')) {
          const shade = extractShade(cleanName) || '500';
          config.theme.extend.colors.secondary[shade] = token.value;
        } else if (cleanName.includes('accent')) {
          const shade = extractShade(cleanName) || '500';
          config.theme.extend.colors.accent[shade] = token.value;
        } else if (cleanName.includes('background')) {
          config.theme.extend.colors.background[cleanName] = token.value;
        } else if (cleanName.includes('surface')) {
          config.theme.extend.colors.surface[cleanName] = token.value;
        } else if (cleanName.includes('text')) {
          config.theme.extend.colors.text[cleanName] = token.value;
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

function extractShade(name) {
  const match = name.match(/(\d+)$/);
  return match ? match[1] : null;
}

// Run the script
if (require.main === module) {
  fetchFigmaFile().catch(console.error);
}

module.exports = { fetchFigmaFile, extractTokensFromFile, generateCSSFromTokens, generateTailwindConfig };