import z from "zod";

export const modalAddEmployeeValidationSchema = z.object({
    name : z.string().min(5, 'Name must be at least 5 characters').nonempty('Please enter the employee name'),
    email : z.email('Please enter a valid email address').nonempty('Please enter the email addres'),
    department : z.number().nonempty()
})

export type TModalAddEmployeeFormValues = z.infer<typeof modalAddEmployeeValidationSchema>
