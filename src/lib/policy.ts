export type PolicyId = 'delivery' | 'returns' | 'privacy'

/** Open a policy sheet from anywhere: openPolicy('privacy') */
export const openPolicy = (id: PolicyId) => window.dispatchEvent(new CustomEvent<PolicyId>('gzk:policy', { detail: id }))
