// Base mapper type for consistent mapping patterns
export type BaseMapper<TEntity, TDatabase> = {
  toEntity(dbData: TDatabase): TEntity;
  toDatabase(entity: TEntity): TDatabase;
  toEntityArray(dbDataArray: TDatabase[]): TEntity[];
  toPartialDatabase(entity: TEntity): Partial<TDatabase>;
};

// Generic mapper functions that can be used as base implementations
export function createBaseMapper<TEntity, TDatabase>(
  toEntityFn: (dbData: TDatabase) => TEntity,
  toDatabaseFn: (entity: TEntity) => TDatabase,
  toPartialDatabaseFn: (entity: TEntity) => Partial<TDatabase>
): BaseMapper<TEntity, TDatabase> {
  return {
    toEntity: toEntityFn,
    toDatabase: toDatabaseFn,
    toEntityArray: (dbDataArray) => dbDataArray.map(toEntityFn),
    toPartialDatabase: toPartialDatabaseFn,
  };
}
