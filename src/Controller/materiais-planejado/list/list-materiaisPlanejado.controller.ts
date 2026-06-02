import {
  HttpRequest,
  HttpResponse,
  Controller,
} from "../../../protocol/http.protocol";
import { badRequest, success } from "../../../helpers";
import MateriaisPlanejadoRepository from "../../../models/materiaisPlanejado.model";
import MaterialRepository from "../../../models/material.model";

export class ListMateriaisPlanejadoController implements Controller {
  async handle(httpRequest: HttpRequest): Promise<HttpResponse> {
    try {
      const { limit = 200, page = 1 } = httpRequest.query || {};
      const { idAtividade } = httpRequest.params;
      const offset = (Number(page) - 1) * Number(limit);

      const whereClause: any = { isDeleted: false };
      if (idAtividade) {
        whereClause.idAtividade = Number(idAtividade);
      }

      const { rows, count } =
        await MateriaisPlanejadoRepository.findAndCountAll({
          distinct: true,
          offset: offset,
          limit: Number(limit),
          where: whereClause,
          include: [
            {
              model: MaterialRepository,
              as: "material",
            },
          ],
          order: [["createdAt", "DESC"]],
        });
      const nPages = Math.ceil(count / Number(limit));

      return success({
        data: rows,
        total: count,
        nPages,
      });
    } catch (error) {
      if (error instanceof Error) {
        return badRequest(error.message);
      }
      return badRequest("Erro inesperado ao processar resposta interna");
    }
  }
}
