export interface IUseCase<IInputDTO = unknown, IOutputDTO = unknown> {
  execute(data: IInputDTO): Promise<IOutputDTO>
}
