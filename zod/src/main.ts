import { z } from 'zod';

// interface User {
//     name: string;
//     age: number;
//     email: string;
// }

const data = {
    name: '홍길동',
    age: 25,
    email: 'hello@example.com',
};

const UserSchema = z.object({
    name: z.string(),
    age: z.number(),
    email: z.email(),
});

type User = z.infer<typeof UserSchema>;

const result = UserSchema.safeParse(data);

if (result.success) {
    console.log(result.data);
} else {
    console.error(result.error);
}
