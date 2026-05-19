const z = require("zod");

const CreateUserDto = z.object({
    name: z.string().min(3),
    email: z.string().optional(),
    password: z.string().optional(),
});


module.exports = CreateUserDto;