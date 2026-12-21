// 当前扩展版本号 (来自 package.json)
import config from '../../../package.json';

export const getVersion = (): string => config.version;
