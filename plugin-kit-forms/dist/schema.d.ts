type TraversalNode = Record<string, unknown> & {
    $field?: string;
    name?: string;
    children?: TraversalValue;
    schema?: TraversalValue;
};
type TraversalValue = TraversalNode | TraversalNode[] | null | undefined;
export declare const evaluateCondition: (condition: string | undefined, data: Record<string, unknown>) => any;
export declare const traverseSchema: (node: TraversalValue, visitor: (node: TraversalNode) => void) => void;
export declare const extractFields: (nodes: TraversalValue) => TraversalNode[];
export declare const extractFieldNames: (content: TraversalValue) => string[];
export declare const getSchemaFieldNames: (node: unknown) => string[];
export declare const createSchemaFieldIndex: (node: unknown) => {
    fieldNames: string[];
    hasField: (fieldName: string) => boolean;
};
export declare const hasSchemaErrors: (errors: Record<string, unknown> | undefined, node: unknown) => boolean;
export {};
//# sourceMappingURL=schema.d.ts.map