import {
  HttpRequest,
  HttpResponse,
  Controller,
} from "../../../protocol/http.protocol";
import { badRequest, success } from "../../../helpers";
import PerfisColaboradoresRepository from "../../../models/PerfisColaboradores";

export class FindPerfisColaboradoresController implements Controller {
  async handle(httpRequest: HttpRequest): Promise<HttpResponse> {
    try {
      const { id } = httpRequest.params;

      if (!id) {
        return badRequest("É necessário informar o ID do perfil");
      }

      const perfil = await PerfisColaboradoresRepository.findOne({
        where: {
          id: Number(id),
          isDeleted: false,
        },
      });

      if (!perfil) {
        return badRequest("Perfil não encontrado");
      }

      return success({ data: perfil });
    } catch (error) {
      if (error instanceof Error) {
        return badRequest(error.message);
      }
      return badRequest("Erro inesperado ao processar resposta interna");
    }
  }
}
