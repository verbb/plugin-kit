import { ConditionDataResolver, FormValues, SchemaIndex, ValidationResult } from './types';
export declare const createValidationEngine: (index: SchemaIndex, options?: {
    conditionDataResolver?: ConditionDataResolver;
}) => {
    validate: (values: FormValues) => ValidationResult;
};
//# sourceMappingURL=ValidationEngine.d.ts.map