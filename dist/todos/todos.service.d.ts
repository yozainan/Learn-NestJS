import { Todo } from './todo.entity';
import { CreateTodoDto } from './dto/create-todo.dto';
export declare class TodosService {
    private todos;
    private idCounter;
    findAll(): Todo[];
    create(createTodoDto: CreateTodoDto): Todo;
    remove(id: number): void;
}
