export interface Credentials {
    email: string
    password: string
}

export interface GeneratedUser {
    username: string
    email: string
    password: string
}

/**
 * Shared state passed between hooks and step definitions.
 */
export const world = {
    credentials: { email: '', password: '' } as Credentials,
    generatedUser: null as GeneratedUser | null
}
