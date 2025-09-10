import { TodosService } from './todos.service';
import { CreateTodoDto } from './dto/create-todo.dto';
import { Todo } from './todo.entity';
export declare class TodosController {
    private readonly todosService;
    constructor(todosService: TodosService);
    findAll(): Todo[];
    create(createTodoDto: CreateTodoDto): Todo;
    remove(id: string): void;
}
