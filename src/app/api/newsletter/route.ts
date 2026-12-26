import { newsletterSchema } from '@/lib/validation';
import { handlePublicForm } from '@/lib/public-form';
import { addSubscriber } from '@/lib/messages';

export async function POST(req: Request) {
  return handlePublicForm(req, newsletterSchema, addSubscriber);
}
