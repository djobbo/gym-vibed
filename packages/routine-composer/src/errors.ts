export class UnknownElementError {
  readonly _tag = "UnknownElementError" as const
  constructor(readonly elementId: string) {}
  get message() {
    return `Unknown element: "${this.elementId}"`
  }
}

export class TransitionError {
  readonly _tag = "TransitionError" as const
  constructor(
    readonly fromElement: string,
    readonly toElement: string,
    readonly reason: string,
  ) {}
}
