import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { EmployeeMohamedElyesZormati } from './employees/employee.mohamed-elyes-zormati.models';
import { EmployeesModuleMohamedElyesZormati } from './employees/employees.mohamed-elyes-zormati.module';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [TypeOrmModule.forRoot({
    type: 'mongodb',
    host: 'localhost',
    port: 27017,
    database: 'entrepriseA',
    entities: [EmployeeMohamedElyesZormati],
    synchronize: true,
    url: process.env.MONGO_URL,
    autoLoadEntities: true,
  }),
    
    EmployeesModuleMohamedElyesZormati],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
