import { Global, Module } from '@nestjs/common';
import { TerminusModule } from '@nestjs/terminus';
import { HealthCheckController } from './health-check/health-check.controller';

@Global()
@Module({
  imports: [TerminusModule],
  controllers: [HealthCheckController],
  providers: [],
})
export class CommonModule {}
