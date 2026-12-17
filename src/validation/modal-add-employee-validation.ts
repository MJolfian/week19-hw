import z from "zod";

export const modalAddEmployeeValidationSchema = z.object({
    name : z.string().trim().nonempty('Please enter the employee name').min(5, 'Name must be at least 5 characters'),
    email : z.email('Please enter a valid email address').nonempty('Please enter the email addres'),
    department : z.number()
})

export type TModalAddEmployeeFormValues = z.infer<typeof modalAddEmployeeValidationSchema>
