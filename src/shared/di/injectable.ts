import { Registry } from '@shared/di/registry.ts'

export function Injectable(): ClassDecorator {
  return (target: any) => {
    const parent = Object.getPrototypeOf(target)

    Registry.getInstance().register(parent.name ? parent : target, target)
  }
}
