import { AfterInsert, AfterRemove, AfterUpdate,BeforeInsert, BeforeUpdate, Column, Entity, ObjectIdColumn} from 'typeorm';
import { ObjectId } from 'mongodb';
import { Exclude, Transform } from 'class-transformer';

@Entity('employees')
export class EmployeeMohamedElyesZormati {
  @ObjectIdColumn()
  @Transform(({ value }) => value?.toString())
  id: ObjectId;

  @Column()
  nom: string;

  @Column()
  rank: number;

  @Column()
  salary: number;

}
