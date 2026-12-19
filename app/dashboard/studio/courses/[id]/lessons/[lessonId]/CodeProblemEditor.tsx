import { ActionForm, SubmitButton } from '@/components/forms';
import { Card, Field, Input, Select, Textarea } from '@/components/ui';
import { saveCodeProblem } from '@/lib/course-actions';

export type CodeProblem = { language: string; function_name: string; starter_code: string; tests: unknown };

const EXAMPLE = '[\n  { "args": [2, 3], "expected": 5 },\n  { "args": [-1, 1], "expected": 0 }\n]';

export default function CodeProblemEditor({ lessonId, courseId, problem }: { lessonId: string; courseId: string; problem: CodeProblem }) {
  const tests = Array.isArray(problem.tests) && problem.tests.length ? JSON.stringify(problem.tests, null, 2) : '';
  return (
    <Card className="mt-6 max-w-[880px] bg-white p-6">
      <h2 className="text-[17px] font-extrabold text-navy">Coding exercise</h2>
      <p className="mt-1 text-[13.5px] text-navy-muted">
        Learners write one function. Each test calls it with <code className="font-mono">args</code> and compares the result with <code className="font-mono">expected</code>.
        Tests run in the learner&apos;s browser, so they are visible and results are self-checked.
      </p>
      <ActionForm action={saveCodeProblem} className="mt-5 space-y-5">
        <input type="hidden" name="lesson_id" value={lessonId} />
        <input type="hidden" name="course_id" value={courseId} />
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Language" htmlFor="language">
            <Select id="language" name="language" defaultValue={problem.language}>
              <option value="javascript">JavaScript</option>
              <option value="python">Python</option>
            </Select>
          </Field>
          <Field label="Function name" htmlFor="function_name" required>
            <Input id="function_name" name="function_name" required pattern="[A-Za-z_][A-Za-z0-9_]*" maxLength={41} defaultValue={problem.function_name} className="font-mono" />
          </Field>
        </div>
        <Field label="Starter code" htmlFor="starter_code" hint="What learners see first">
          <Textarea id="starter_code" name="starter_code" rows={8} maxLength={20000} defaultValue={problem.starter_code}
            placeholder={'function solve(a, b) {\n  // your code\n}'} className="font-mono text-[13.5px]" />
        </Field>
        <Field label="Tests (JSON)" htmlFor="tests" hint="Up to 50">
          <Textarea id="tests" name="tests" rows={10} defaultValue={tests} placeholder={EXAMPLE} className="font-mono text-[13.5px]" />
        </Field>
        <SubmitButton size="sm">Save exercise</SubmitButton>
      </ActionForm>
    </Card>
  );
}
