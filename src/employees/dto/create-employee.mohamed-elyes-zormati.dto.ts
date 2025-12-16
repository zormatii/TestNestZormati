import { Type } from 'class-transformer';
import { IsDate, IsEmail, IsIn, IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';

export class CreateEmployeeDtoMohamedElyesZormati {

  @IsString()
    @IsNotEmpty()
    nom: string;
  
    @IsNumber()
    @IsIn([1, 2, 3])
    rank: number;
  
    @IsNumber()
    salary: number;
}
