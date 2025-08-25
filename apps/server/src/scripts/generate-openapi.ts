import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { generateOpenAPISpec } from '../lib/openapi';
import { router } from '../routers';

async function main() {
  try {
    console.log('Generating OpenAPI specification...');
    const spec = await generateOpenAPISpec(router);

    const outputPath = join(process.cwd(), 'openapi.json');
    writeFileSync(outputPath, JSON.stringify(spec, null, 2));

    console.log(
      `✅ OpenAPI specification generated successfully at: ${outputPath}`
    );
  } catch (error) {
    console.error('❌ Failed to generate OpenAPI specification:', error);
    process.exit(1);
  }
}

main();
