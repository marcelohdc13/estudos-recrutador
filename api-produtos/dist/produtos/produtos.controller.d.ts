import { ProdutosService } from './produtos.service';
import { CreateProdutoDto } from './dto/create-produto.dto';
import { UpdateProdutoDto } from './dto/update-produto.dto';
export declare class ProdutosController {
    private readonly produtosService;
    constructor(produtosService: ProdutosService);
    create(createProdutoDto: CreateProdutoDto): string;
    findAll(): {
        nome: string;
        preco: number;
        estoque: number;
    }[];
    findOne(id: string): string;
    update(id: string, updateProdutoDto: UpdateProdutoDto): string;
    remove(id: string): string;
}
