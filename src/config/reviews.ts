// Server only: the env var is not available in client bundles.
export const REVIEW_PATH = '/review'

export const reviewsEnabled = Boolean(process.env.GOOGLE_REVIEW_URL?.trim())
