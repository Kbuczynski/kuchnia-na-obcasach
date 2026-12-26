const wordpressUrl = (
  process.env.REACT_APP_WORDPRESS_URL || "https://kuchnianaobcasach.netart.com"
).replace(/\/+$/, "");

export const API = `${wordpressUrl}/wp-json/wp/v2/`;

export const POSTS_PER_PAGE = 12;

export const GOOGLE_ADS_SRC = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js`;

export const GOOGLE_ADS_CLIENT = `ca-pub-7316411842170438`;

