import { Router } from "express";
import { adapterRouter } from "../../adapter/router.adapter";
import { CreateAtividadesController } from "./create/create-atividades.controller";
import { ListAtividadesController } from "./list/list-atividades.controller";
import { FindAtividadesController } from "./find/find-atividades.controller";
import { CreateMaterialUtilizadoController } from "../materiais-utilizados/create/create-materiaisUtilizados.controller";
import { ListMaterialUtilizadoController } from "../materiais-utilizados/list/list-materiaisUtilizados.controller";
import { FindMateriaisUtilizados } from "../materiais-utilizados/find/find-materiaisUtilizados.controller";
import { CreateMateriaisPlanejadoController } from "../materiais-planejado/create/create.materiaisPlanejado.controller";
import { ListMateriaisPlanejadoController } from "../materiais-planejado/list/list-materiaisPlanejado.controller";
import { FindMateriaisPlanejadoController } from "../materiais-planejado/find/find-materiaisPlanejado.controller";
import { CreatePerfisPlanejadoController } from "../perfisPlanejado/create/create-perfisPlanejado.controller";
import { ListPerfisPlanejadoController } from "../perfisPlanejado/list/list-perfisPlanejado.controller";
import { FindPerfisPlanejadoController } from "../perfisPlanejado/find/find-perfisPlanejado.controller";
import { DeleteMateriaisPlanejadoController } from "../materiais-planejado/delete/delete-materiaisPlanejado.controller";

class AtividadesRouter {
  public router: Router;

  constructor() {
    this.router = Router();
    this.routers();
  }

  private routers(): void {
    this.router.post(
      "/criarAtividade",
      adapterRouter(new CreateAtividadesController()),
    );
    this.router.get(
      "/listarAtividades",
      adapterRouter(new ListAtividadesController()),
    );

    this.router.post(
      "/:idAtividade/materialUtilizados",
      adapterRouter(new CreateMaterialUtilizadoController()),
    );

    this.router.post(
      "/:idAtividade/materiaisPlanejado",
      adapterRouter(new CreateMateriaisPlanejadoController()),
    );

    this.router.post(
      "/:idAtividade/perfisPlanejado",
      adapterRouter(new CreatePerfisPlanejadoController()),
    );

    this.router.get(
      "/:idAtividade/perfisPlanejado",
      adapterRouter(new ListPerfisPlanejadoController()),
    );

    this.router.get(
      "/perfisPlanejado/:id",
      adapterRouter(new FindPerfisPlanejadoController()),
    );

    this.router.get(
      "/:idAtividade/mateiraisUtilizados",
      adapterRouter(new ListMaterialUtilizadoController()),
    );

    this.router.get(
      "/:idAtividade/materiaisPlanejado",
      adapterRouter(new ListMateriaisPlanejadoController()),
    );
    this.router.get(
      "/materiaisPlanejado/:id",
      adapterRouter(new FindMateriaisPlanejadoController()),
    );

    this.router.delete(
      "/materiaisPlanejado/:id",
      adapterRouter(new DeleteMateriaisPlanejadoController()),
    );

    this.router.get(
      "/materiaisUtilizados/:id",
      adapterRouter(new FindMateriaisUtilizados()),
    );

    this.router.get("/:id", adapterRouter(new FindAtividadesController()));
  }
}

export default new AtividadesRouter().router;
