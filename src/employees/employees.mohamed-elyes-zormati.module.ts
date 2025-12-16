import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EmployeeMohamedElyesZormati } from './employee.mohamed-elyes-zormati.models';
import { EmployeesServiceMohamedElyesZormati } from './employees.mohamed-elyes-zormati.service';
import { EmployeesControllerMohamedElyesZormati } from './employees.mohamed-elyes-zormati.controller';
//import { EmployeeAlertGateway } from '../interceptors/employee-alert.gateway';

@Module({
  imports: [TypeOrmModule.forFeature([EmployeeMohamedElyesZormati])],
  providers: [EmployeesServiceMohamedElyesZormati, ],
  controllers: [EmployeesControllerMohamedElyesZormati],
})
export class EmployeesModuleMohamedElyesZormati {}
