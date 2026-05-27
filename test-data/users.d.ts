declare module '*.json' {
    const value: {
        defaultPassword: string
        invalidLogin: {
            email: string
            password: string
        }
    }
    export default value
}
