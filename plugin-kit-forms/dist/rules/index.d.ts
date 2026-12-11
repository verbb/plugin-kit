import { emailRule } from './email';
import { emailOrVariableRule } from './emailOrVariable';
import { handleRule } from './handle';
import { maxRule } from './max';
import { minRule } from './min';
import { requiredRule } from './required';
import { requiredRichTextRule } from './requiredRichText';
import { isRequiredRuleName, REQUIRED_RULE_NAMES } from './requiredRules';
import { uniqueHandleRule } from './uniqueHandle';
import { SchemaNode } from '../types';
export type RuleHandlerContext = {
    path: string;
    values: Record<string, unknown>;
    field: SchemaNode;
};
export type RuleHandler = (value: unknown, label: string, args: string[], context?: RuleHandlerContext) => string | null;
export declare const ruleHandlers: Record<string, RuleHandler>;
export { emailRule, emailOrVariableRule, handleRule, maxRule, minRule, requiredRule, requiredRichTextRule, isRequiredRuleName, REQUIRED_RULE_NAMES, uniqueHandleRule, };
//# sourceMappingURL=index.d.ts.map