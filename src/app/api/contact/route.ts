import { messageSchema } from '@/lib/validation';
import { handlePublicForm } from '@/lib/public-form';
import { createMessage } from '@/lib/messages';

export async function POST(req: Request) {
  return handlePublicForm(req, messageSchema, createMessage);
}
