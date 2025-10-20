import { denormalize, schema } from "normalizr";

export type NormalizedPayload = {
  entities: Record<string, any>;
  result: any;
};

export function denormalizeData<T>(
  data: NormalizedPayload,
  entitySchema: schema.Entity | schema.Array
): T {
  return denormalize(data.result, entitySchema, data.entities);
}
