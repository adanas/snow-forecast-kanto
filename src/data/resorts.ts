export interface SkiResort {
  id: string;
  name: string;
  prefecture: string;
  latitude: number;
  longitude: number;
  url: string;
  image?: string; // URL to an image (optional)
}

export const RESORTS: SkiResort[] = [
  {
    id: "hunter-mountain",
    name: "ハンターマウンテン塩原",
    prefecture: "栃木県",
    latitude: 36.9356,
    longitude: 139.7894,
    url: "https://www.hunter.co.jp/",
  },
  {
    id: "mt-jeans-nasu",
    name: "マウントジーンズ那須",
    prefecture: "栃木県",
    latitude: 37.1425,
    longitude: 140.0197,
    url: "https://www.mtjeans.com/",
  },
  {
    id: "tambara",
    name: "たんばらスキーパーク",
    prefecture: "群馬県",
    latitude: 36.7578,
    longitude: 139.0489,
    url: "https://www.tambara.co.jp/winter/",
  },
  {
    id: "kawaba",
    name: "川場スキー場",
    prefecture: "群馬県",
    latitude: 36.7903,
    longitude: 139.0711,
    url: "https://www.kawaba.co.jp/",
  },
  {
    id: "kusatsu",
    name: "草津温泉スキー場",
    prefecture: "群馬県",
    latitude: 36.6264,
    longitude: 138.5875,
    url: "https://www.932-onsen.com/winter/index",
  },
  {
    id: "norn",
    name: "ノルン水上スキー場",
    prefecture: "群馬県",
    latitude: 36.7389,
    longitude: 138.9953,
    url: "http://www.norn.co.jp/",
  },
  {
    id: "sayama",
    name: "狭山スキー場",
    prefecture: "埼玉県",
    latitude: 35.7994,
    longitude: 139.4344,
    url: "https://www.sayamaski.jp/",
  },
  {
    id: "marunuma",
    name: "丸沼高原スキー場",
    prefecture: "群馬県",
    latitude: 36.8149,
    longitude: 139.3303,
    url: "https://www.marunuma.jp/winter/",
  },
  {
    id: "greenpia-tsunan",
    name: "ニュー・グリーンピア津南",
    prefecture: "新潟県",
    latitude: 36.9642,
    longitude: 138.6881,
    url: "https://new-greenpia.com/ski/",
  },
  {
    id: "yeti",
    name: "スノーパーク イエティ",
    prefecture: "静岡県",
    latitude: 35.3197,
    longitude: 138.7611,
    url: "https://www.yeti-resort.com/",
  },
];
