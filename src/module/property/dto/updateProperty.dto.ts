import { CreatePropertyDto } from "./createProperty.dto";
import { PartialType } from '@nestjs/swagger'
export class UpdatePorpertyDto extends PartialType(CreatePropertyDto) { }