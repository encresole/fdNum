export function linkedinTarget(value?: string): string | undefined {
  if (!value || !URL.canParse(value)) return;
  const url = new URL(value);
  if (
    !['https://linkedin.com', 'https://www.linkedin.com'].includes(
      url.origin,
    ) ||
    url.username ||
    url.password ||
    !/^\/(company|groups|in)\/[\w-]+\/?$/.test(url.pathname)
  )
    return;
  return url.origin + url.pathname;
}

export const linkedinUrl = linkedinTarget(process.env.LINKEDIN_URL);
