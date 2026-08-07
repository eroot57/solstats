import express from 'express';
import {
  fetchers,
  getCache,
  getLlamaProtocolsJob,
  jobs,
  platforms,
  runFetcher,
  fetchersByAddressSystem,
} from '@sonarwatch/portfolio-plugins';
import { isAddress, networks, NetworkId } from '@sonarwatch/portfolio-core';
import * as dotenv from 'dotenv';
import { resolve } from 'path';
import { json } from './utils';
import { allPlatformIds } from '@sonarwatch/portfolio-plugins';

const tokenSymbols: Record<string, string> = {
  So11111111111111111111111111111111111111112: 'SOL',
  '11111111111111111111111111111111': 'SOL',
  EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v: 'USDC',
  Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB: 'USDT',
  mSoLzYCxHdYgdzU16g5QSh3i5K3z3KZK7ytfqcJm7So: 'mSOL',
  stSoLrzCxHdYgdzU16g5QSh3i5K3z3KZK7ytfqcJm7So: 'stSOL',
  '7dHbWXmci3dT8UFYWYZweBLXgycu7Y3iL6trKn1Y7ARj': 'stSOL',
  DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263: 'BONK',
  JUPyiwrYJFskUPiHa7hkeR8VUtAeFoSYbKedZNsDvCN: 'JUP',
  '4k3Dyjzvzp8eMZWUXbBCjEvwSkkk59S5iCNLY3QrkX6R': 'RAY',
  SRMuApVNdxXokk5GT7XD5cUUgXMBCoAz2LHeuAoKWRt: 'SRM',
  AGFEad2et2ZJif9jaGDMi8oTNvNM18GehXe2bFxr93yZ: 'FIDA',
  '9n4nbM7ZfLUiEk5Ka2yCHR1EYmLGYMYzH8CfZVw9YmC': 'BTC (Portal)',
  '2FPyTwcZLUg1MDrwsyoP4D6s1tM6hAkTAxj3ANVCDIET': 'ETH (Portal)',
};

dotenv.config({ path: resolve(__dirname, '../../.env') });

const host = process.env['HOST'] ?? '0.0.0.0';
const port = process.env['PORT'] ? Number(process.env['PORT']) : 8080;

const app = express();
app.use(express.json());

const api = express.Router();

const allJobs = [...jobs, getLlamaProtocolsJob(platforms)];

/**
 * Healthcheck endpoint
 */
api.get('/health', (req, res) => {
  const missingEnvs: string[] = [];

  const solanaRpcEnv = process.env['PORTFOLIO_SOLANA_RPC'];
  if (!solanaRpcEnv) {
    missingEnvs.push('PORTFOLIO_SOLANA_RPC');
  }
  const cacheConfigTypeEnv = process.env['CACHE_CONFIG_TYPE'];
  if (!cacheConfigTypeEnv) {
    missingEnvs.push('CACHE_CONFIG_TYPE');
  }

  if (missingEnvs.length > 0) {
    return json(res, {
      status: 500,
      message: 'API server is unhealthy. Missing ENV variables',
      data: { missingEnvs },
    });
  }

  return json(res, {
    status: 200,
    message: 'Solana Portfolio Tracker API is healthy.',
    data: {
      version: '1.0.0',
      network: 'solana',
      plugins: platforms.length,
      fetchers: fetchers.length,
      jobs: jobs.length,
    },
  });
});

/**
 * List all supported platforms
 */
api.get('/platforms', (req, res) => {
  return json(res, {
    status: 200,
    message: 'Platforms retrieved',
    data: platforms.map((p) => ({
      id: p.id,
      name: p.name,
      image: p.image,
    })),
  });
});

/**
 * List all jobs
 */
api.get('/jobs', (req, res) => {
  return json(res, {
    status: 200,
    message: 'Jobs retrieved',
    data: jobs.map((j) => ({
      id: j.id,
      labels: j.labels,
    })),
  });
});

/**
 * Run a specific job
 */
api.get('/jobs/:id', async (req, res) => {
  try {
    const jobId = req.params.id;

    const job = allJobs.find((f) => f.id === jobId);
    if (!job) {
      return json(res, {
        status: 404,
        message: `Job not found: ${jobId}`,
      });
    }

    const cache = getCache();

    const startDate = Date.now();
    console.log(`Running job: ${jobId}`);
    await job.executor(cache);

    const duration = ((Date.now() - startDate) / 1000).toFixed(2);
    return json(res, {
      status: 200,
      message: `Job completed in ${duration}s`,
    });
  } catch (exception) {
    return json(res, {
      status: 500,
      message: 'Internal Server Error',
      exception,
    });
  }
});

/**
 * List all fetchers
 */
api.get('/fetchers', (req, res) => {
  return json(res, {
    status: 200,
    message: 'Fetchers retrieved',
    data: fetchers.map((f) => ({
      id: f.id,
      networkId: f.networkId,
    })),
  });
});

/**
 * Run a fetcher for a wallet address
 * Example: GET /run/fetcher/wallet-tokens-solana/AtwotQFfkAr3FFKpn3aq1ePBS1SHM67nE8vR5ej7cPS1
 */
api.get('/fetcher/:fetcherId/:address', async (req, res) => {
  try {
    const { fetcherId, address } = req.params;

    const fetcher = fetchers.find((f) => f.id === fetcherId);
    if (!fetcher) {
      return json(res, {
        status: 404,
        message: `Fetcher not found: ${fetcherId}`,
      });
    }

    // Validate address for the fetcher's network
    const network = Object.values(networks).find(
      (n) => n.id === fetcher.networkId
    );
    if (network && !isAddress(address, network.addressSystem)) {
      return json(res, {
        status: 400,
        message: `Invalid address for network ${network.name}`,
      });
    }

    const cache = getCache();
    const startDate = Date.now();
    console.log(`Running fetcher: ${fetcherId} for ${address}`);

    const result = await runFetcher(address, fetcher, cache);

    const duration = ((Date.now() - startDate) / 1000).toFixed(2);
    return json(res, {
      status: 200,
      message: `Fetcher completed in ${duration}s`,
      data: {
        address,
        network: fetcher.networkId,
        elements: result.elements,
        count: result.elements.length,
      },
    });
  } catch (exception) {
    return json(res, {
      status: 500,
      message: 'Internal Server Error',
      exception,
    });
  }
});

/**
 * Get full portfolio for a Solana wallet
 * Runs all Solana fetchers and aggregates results
 */
api.get('/portfolio/:address', async (req, res) => {
  try {
    const { address } = req.params;

    // Validate Solana address
    if (!isAddress(address, 'solana')) {
      return json(res, {
        status: 400,
        message: 'Invalid Solana address',
      });
    }

    const cache = getCache();
    const startDate = Date.now();
    console.log(`Fetching portfolio for: ${address}`);

    // Get all Solana fetchers
    const solanaFetchers = fetchers.filter(
      (f) => f.networkId === NetworkId.solana
    );

    const allElements = [];
    const errors: { fetcherId: string; error: string }[] = [];

    // Run all Solana fetchers
    for (const fetcher of solanaFetchers) {
      try {
        const result = await runFetcher(address, fetcher, cache);
        allElements.push(...result.elements);
      } catch (e) {
        errors.push({
          fetcherId: fetcher.id,
          error: e instanceof Error ? e.message : String(e),
        });
      }
    }

    const duration = ((Date.now() - startDate) / 1000).toFixed(2);

    // Compute totalValue and add name to each element
    let totalValue = 0;
    const enrichedElements = allElements.map((el) => {
      const value = el.value ?? 0;
      totalValue += value;

      // Derive name from assets
      let name = el.platformId;
      const d = el.data as any;
      if (d?.assets?.length > 0) {
        const first = d.assets[0];
        const addr = first.data?.address;
        if (addr && tokenSymbols[addr]) name = tokenSymbols[addr];
        else if (first.data?.symbol) name = first.data.symbol;
        else if (first.data?.name) name = first.data.name;
        else if (addr) name = String(addr).slice(0, 8) + '...';
      }
      if (d?.liquidities?.length > 0) {
        const liq = d.liquidities[0];
        if (liq.assets?.[0]?.data?.address) {
          const symbols = liq.assets.map((a: any) => {
            const addr = a.data?.address;
            if (addr && tokenSymbols[addr]) return tokenSymbols[addr];
            return a.data?.symbol || (addr ? String(addr).slice(0, 6) + '...' : '?');
          }).filter(Boolean);
          if (symbols.length) name = symbols.join(' / ');
        }
      }

      return { ...el, name };
    });

    return json(res, {
      status: 200,
      message: `Portfolio fetched in ${duration}s`,
      data: {
        address,
        network: 'solana',
        allPlatformsIncluded: true,
        totalValue,
        totalElements: enrichedElements.length,
        elements: enrichedElements,
        allPlatforms: allPlatformIds,
        platformsCount: allPlatformIds.length,
        errors: errors.length > 0 ? errors : undefined,
      },
    });
  } catch (exception) {
    return json(res, {
      status: 500,
      message: 'Internal Server Error',
      exception,
    });
  }
});

app.use('/run', api);

app.listen(port, host, () => {
  console.log(`[ ready ] http://${host}:${port}`);
  console.log(`Solana Portfolio Tracker API v1.0.0`);
  console.log(`Endpoints:`);
  console.log(`  GET /run/health              - Healthcheck`);
  console.log(`  GET /run/platforms            - List platforms`);
  console.log(`  GET /run/jobs                 - List jobs`);
  console.log(`  GET /run/jobs/:id             - Run a job`);
  console.log(`  GET /run/fetchers             - List fetchers`);
  console.log(`  GET /run/fetcher/:id/:addr    - Run a fetcher`);
  console.log(`  GET /run/portfolio/:address   - Get full portfolio`);
});
