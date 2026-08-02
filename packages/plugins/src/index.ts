import { Platform } from '@sonarwatch/portfolio-core';
import { Fetcher } from './Fetcher';
import { AirdropFetcher } from './AirdropFetcher';
import { Job } from './Job';
import { getFetchersByAddressSystem } from './utils/misc/getFetchersByAddressSystem';
import * as orphanPlatforms from './orphanPlatforms';

// SOLANA-ONLY PLUGINS
import * as tokens from './plugins/tokens';
import * as nativeStake from './plugins/native-stake';
import * as switchboard from './plugins/switchboard';
import * as marinade from './plugins/marinade';
import * as marginfi from './plugins/marginfi';
import * as saber from './plugins/saber';
import * as save from './plugins/save';
import * as raydium from './plugins/raydium';
import * as orca from './plugins/orca';
import * as meteora from './plugins/meteora';
import * as tensor from './plugins/tensor';
import * as orders from './plugins/orders';
import * as drift from './plugins/drift';
import * as mango from './plugins/mango';
import * as kamino from './plugins/kamino';
import * as hawksight from './plugins/hawksight';
import * as daos from './plugins/daos';
import * as lulo from './plugins/lulo';
import * as fluxbeam from './plugins/fluxbeam';
import * as jupiter from './plugins/jupiter';
import * as zeta from './plugins/zeta';
import * as atrix from './plugins/atrix';
import * as zeroOne01 from './plugins/01';
import * as goosefx from './plugins/goosefx';
import * as rain from './plugins/rain';
import * as lifinity from './plugins/lifinity';
import * as port from './plugins/port';
import * as parcl from './plugins/parcl';
import * as pyth from './plugins/pyth';
import * as driftMM from './plugins/drift-market-maker-vault';
import * as flash from './plugins/flash';
import * as bonkrewards from './plugins/bonkrewards';
import * as accessprotocol from './plugins/accessprotocol';
import * as bskt from './plugins/bskt';
import * as genesysgo from './plugins/genesysgo';
import * as aurory from './plugins/aurory';
import * as xStakingSolana from './plugins/x-staking-solana';
import * as splStaking from './plugins/armada-staking';
import * as symmetry from './plugins/symmetry';
import * as staratlas from './plugins/staratlas';
import * as tulip from './plugins/tulip';
import * as phoenix from './plugins/phoenix';
import * as uxd from './plugins/uxd';
import * as banx from './plugins/banx';
import * as nosana from './plugins/nosana';
import * as jito from './plugins/jito';
import * as magiceden from './plugins/magiceden';
import * as clone from './plugins/clone';
import * as sandglass from './plugins/sandglass';
import * as bonfida from './plugins/bonfida';
import * as cropper from './plugins/cropper';
import * as hedgehog from './plugins/hedgehog';
import * as whalesmarket from './plugins/whalesmarket';
import * as futarchy from './plugins/futarchy';
import * as moonwalk from './plugins/moonwalk';
import * as citrus from './plugins/citrus';
import * as sharky from './plugins/sharky';
import * as sanctum from './plugins/sanctum';
import * as allbridge from './plugins/allbridge';
import * as famousfoxfederation from './plugins/famousfoxfederation';
import * as nxfinance from './plugins/nxfinance';
import * as solayer from './plugins/solayer';
import * as picasso from './plugins/picasso';
import * as quarry from './plugins/quarry';
import * as thevault from './plugins/thevault';
import * as stabble from './plugins/stabble';
import * as francium from './plugins/francium';
import * as adrastea from './plugins/adrastea';
import * as elemental from './plugins/elemental';
import * as adrena from './plugins/adrena';
import * as loopscale from './plugins/loopscale';
import * as vaultka from './plugins/vaultka';
import * as zelo from './plugins/zelo';
import * as hxro from './plugins/hxro';
import * as spdr from './plugins/spdr';
import * as grass from './plugins/grass';
import * as cyberfrogs from './plugins/cyberfrogs';
import * as metaplex from './plugins/metaplex';
import * as photofinish from './plugins/photofinish';
import * as pudgypenguins from './plugins/pudgypenguins';
import * as gpool from './plugins/gpool';
import * as defiland from './plugins/defiland';
import * as perena from './plugins/perena';
import * as fragmetric from './plugins/fragmetric';
import * as divvy from './plugins/divvy';
import * as exponent from './plugins/exponent';
import * as ratex from './plugins/ratex';
import * as defituna from './plugins/defituna';
import * as iloop from './plugins/iloop';
import * as sonic from './plugins/sonic';
import * as pluto from './plugins/pluto';
import * as layer3 from './plugins/layer3';
import * as puffcoin from './plugins/puffcoin';
import * as triad from './plugins/triad';
import * as baskt from './plugins/baskt';
import * as guano from './plugins/guano';
import * as coingecko from './plugins/coingecko';
import * as zeus from './plugins/zeus';
import * as llamaProtocols from './plugins/llama-protocols';

export {
  walletTokensPlatform,
  walletNftsPlatform,
} from './plugins/tokens/constants';

export { getFetchersByAddressSystem } from './utils/misc/getFetchersByAddressSystem';
export { isSolanaAddressActive } from './utils/solana/isActive';

export * from './Cache';
export * from './Fetcher';
export * from './AirdropFetcher';
export * from './Job';
export * from './utils/name-service';
export * from './utils/blank';
export { getLlamaProtocolsJob } from './plugins/llama-protocols';
export { jupFetcherIds } from './plugins/jupiter';
export { solanaSimpleFetcher } from './plugins/tokens';

const modules = [
  tokens,
  nativeStake,
  switchboard,
  marinade,
  marginfi,
  saber,
  save,
  raydium,
  orca,
  meteora,
  tensor,
  orders,
  drift,
  mango,
  kamino,
  hawksight,
  daos,
  lulo,
  fluxbeam,
  jupiter,
  zeta,
  atrix,
  zeroOne01,
  goosefx,
  rain,
  lifinity,
  port,
  parcl,
  pyth,
  driftMM,
  flash,
  bonkrewards,
  accessprotocol,
  bskt,
  genesysgo,
  aurory,
  xStakingSolana,
  splStaking,
  symmetry,
  staratlas,
  tulip,
  phoenix,
  uxd,
  banx,
  nosana,
  jito,
  magiceden,
  clone,
  sandglass,
  bonfida,
  cropper,
  hedgehog,
  whalesmarket,
  futarchy,
  moonwalk,
  citrus,
  sharky,
  sanctum,
  allbridge,
  famousfoxfederation,
  nxfinance,
  solayer,
  picasso,
  quarry,
  thevault,
  stabble,
  francium,
  adrastea,
  elemental,
  adrena,
  loopscale,
  vaultka,
  zelo,
  hxro,
  spdr,
  grass,
  cyberfrogs,
  metaplex,
  photofinish,
  pudgypenguins,
  gpool,
  defiland,
  perena,
  fragmetric,
  divvy,
  exponent,
  ratex,
  defituna,
  iloop,
  sonic,
  pluto,
  layer3,
  puffcoin,
  triad,
  baskt,
  guano,
  coingecko,
  orphanPlatforms,
  zeus,
];

// PLATFORMS //
export const platforms: Platform[] = modules
  .map((module) => module.platforms)
  .flat();

// JOBS //
export const jobs: Job[] = modules
  .map((module): Job[] => {
    if ('jobs' in module) {
      return module.jobs as Job[];
    }
    return [];
  })
  .flat();

// FETCHERS //
export const fetchers: Fetcher[] = modules
  .map((module): Fetcher[] => {
    if ('fetchers' in module) {
      return module.fetchers as Fetcher[];
    }
    return [];
  })
  .flat();
export const fetchersByAddressSystem = getFetchersByAddressSystem(fetchers);

export const airdropFetchers: AirdropFetcher[] = modules
  .map((module): AirdropFetcher[] => {
    if ('airdropFetchers' in module) {
      return module.airdropFetchers as AirdropFetcher[];
    }
    return [];
  })
  .flat();
export const airdropFetchersByAddressSystem =
  getFetchersByAddressSystem(airdropFetchers);
export * from './all-platform-ids';
