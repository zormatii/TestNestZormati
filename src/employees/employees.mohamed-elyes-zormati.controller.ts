import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, Post, Put } from '@nestjs/common';
import { EmployeesServiceMohamedElyesZormati } from './employees.mohamed-elyes-zormati.service';
import { CreateEmployeeDtoMohamedElyesZormati } from './dto/create-employee.mohamed-elyes-zormati.dto';
import { UpdateEmployeeDtoMohamedElyesZormati } from './dto/update-employee.mohamed-elyes-zormati.dto';

@Controller('employees')
export class EmployeesControllerMohamedElyesZormati {
  constructor(private readonly service: EmployeesServiceMohamedElyesZormati) {}


  @Get("/hello")
  hello():string{
    return "yemchi";
  }

  @Post("/AddEmploye")
    @HttpCode(HttpStatus.CREATED)
    create(@Body() dto: CreateEmployeeDtoMohamedElyesZormati) {
      return this.service.add(dto);
    }

  @Get('showEmployees')
  findAll() {
    return this.service.findAll();
  }

  @Get('showEmploye/:id')
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @Delete('DeleteEmploye/:id')
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }

  @Put('UpdateEmploye/:id')
  update(@Param('id') id: string, @Body() dto: UpdateEmployeeDtoMohamedElyesZormati) {
    return this.service.update(id, dto);
  }

  @Get('searchByName/:nom')
  search(@Param('nom') nom: string) {

    return this.service.searchByName(nom);
  }

  @Post('increaseSalary/:id')
  increase(@Param('id') id: string, 
           @Body('percentage') p: number)  {
               return this.service.increaseSalary(id, p);
  }

  @Get('aboveAverage')
  aboveAverage() {
    
    return this.service.aboveAverage();
  }

  @Get('rank/:num')
  byRank(@Param('num') num: number) {
    return this.service.findByRank(Number(num));
  }


}
