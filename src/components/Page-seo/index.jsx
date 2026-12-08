import React from "react";
import Head from "next/head";
import siteUrl from "../../data/site";

const PageSeo = ({ title, description, path, schemas = [] }) => {
  const pageUrl = `${siteUrl}${path}`;
  return (
    <Head>
      <title>{title}</title>
      <link rel="canonical" href={pageUrl} />
      <meta name="description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={pageUrl} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={`${siteUrl}/img/atom-logo-light.svg`} />
      <meta property="og:site_name" content="WeMaAd" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content="@WemaadL" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={`${siteUrl}/img/atom-logo-light.svg`} />
      {schemas.map((schema) => (
        <script
          key={schema["@type"]}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </Head>
  );
};

export default PageSeo;
