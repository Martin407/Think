export class DurableObject<Env = unknown> {
  constructor(protected state: any, protected env: Env) {}
}
