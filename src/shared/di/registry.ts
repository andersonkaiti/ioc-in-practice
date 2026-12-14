export type Constructor<T> = new (...args: any[]) => T

export type Token<T> = abstract new (...args: any[]) => T

export class Registry {
  private readonly services: Map<Token<any>, Constructor<any>> = new Map()
  private static instance: Registry

  private constructor() {}

  static getInstance() {
    if (!Registry.instance) {
      Registry.instance = new Registry()
    }

    return Registry.instance
  }

  register<T>(token: Token<T>, implementation: Constructor<T>) {
    if (this.services.has(token)) {
      throw new Error(`${token} is already registered.`)
    }

    this.services.set(token, implementation)
  }

  resolve<T>(token: Token<T>): T {
    const implementation = this.services.get(token)

    if (!implementation) {
      throw new Error(`${token} was not found in the registry.`)
    }

    const paramTypes: Constructor<any>[] =
      Reflect.getMetadata('design:paramtypes', implementation) ?? []

    const dependencies = paramTypes.map((construct) => this.resolve(construct))

    return new implementation(...dependencies)
  }
}
