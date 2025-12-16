import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { MongoRepository } from 'typeorm';
import { EmployeeMohamedElyesZormati } from './employee.mohamed-elyes-zormati.models';
import { ObjectId } from 'mongodb';
import { CreateEmployeeDtoMohamedElyesZormati } from './dto/create-employee.mohamed-elyes-zormati.dto';
import { UpdateEmployeeDtoMohamedElyesZormati } from './dto/update-employee.mohamed-elyes-zormati.dto';

@Injectable()
export class EmployeesServiceMohamedElyesZormati {
  
    constructor(
    @InjectRepository(EmployeeMohamedElyesZormati)
    private readonly repo: MongoRepository<EmployeeMohamedElyesZormati>,
  ) {}

  private oid(id: string): ObjectId {
    if (!ObjectId.isValid(id)) throw new BadRequestException('Invalid ID');
    return new ObjectId(id);
  }

  
  async add(dto: CreateEmployeeDtoMohamedElyesZormati): Promise<EmployeeMohamedElyesZormati> {
      try {
        const now = new Date();
        const employee = this.repo.create({
          nom: dto.nom,
          rank: dto.rank,
          salary: dto.salary,
        });
  
        return await this.repo.save(employee);
      } catch (error) {
        
        console.error('Error', error);
        throw new InternalServerErrorException('Failed');
      }
    }

  
  async findAll() {
    return this.repo.find();
  }

  
  async findOne(id: string) {
    const emp = await this.repo.findOneBy({ _id: this.oid(id) });
      if (!emp) throw new NotFoundException();
    
      return emp;
  }

  
  async remove(id: string) {
       const emp = await this.findOne(id);
    await this.repo.remove(emp);
  }

  
  async update(id: string, dto: UpdateEmployeeDtoMohamedElyesZormati) {
    const emp = await this.findOne(id);
     Object.assign(emp, dto);
    
    return this.repo.save(emp);
  }

  async searchByName(nom: string) {
    return this.repo.find({ 
        where: { nom: nom } as any 
    });
  }

  
  async increaseSalary(id: string, percentage: number) {
    const emp = await this.findOne(id);
     emp.salary += emp.salary * (percentage / 100);

       return this.repo.save(emp);
  }

  
  async aboveAverage() {
  const result = await this.repo.aggregate([
    { $group: { _id: null, avgSalary: { $avg: '$salary' } } },
  ]).toArray();

  const avgSalary = result?.[0]?.avgSalary;
  if (avgSalary === undefined) return [];

  return this.repo.findBy({
  } as any);
}



  
  async findByRank(rank: number) {
    return this.repo.find({
      where: { rank: { $gte: rank } } as any,
    });
  }

}
