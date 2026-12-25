import z from "zod";
// add employee modal
export const modalAddEmployeeValidationSchema = z.object({
    name : z.string().trim().nonempty('Please enter the employee name (Required)').min(5, 'Name must be at least 5 characters'),
    // is equal to : z.string().trim().min(1, 'Please enter the employee name (Required)').min(5, 'Name must be at least 5 characters')
    email : z.string().trim().min(1, 'Please enter the email addres (Required)').pipe(z.email('Please enter a valid email address')),
    // .email() dont work here and if write nonempty at the end after the z.email() its message(required) never show :          z.string().nonempty('Please enter the email addres (Required)').email('Please enter a valid email address'),
    departmentId : z.string().min(1, 'Please select a department (Required)').transform(Number) // or: .transform(value => Number(value))
})

export type TEmployeeInput = z.input<typeof modalAddEmployeeValidationSchema>;
export type TEmployeeOutput = z.output<typeof modalAddEmployeeValidationSchema>;
// export type TModalAddEmployeeFormValues = z.infer<typeof modalAddEmployeeValidationSchema>


// add department modal
export const modalAddDepartmentValidationSchema = z.object({
    // name : modalAddEmployeeValidationSchema.shape.name // this mean validate just like name field in modalAddEmployeeValidationSchema
    name : z.string().trim().min(1, 'Please enter the employee name (Required)').min(2, 'Name must be at least 5 characters')
})

// export type TModalAddDepartmentFormValuesInput = z.input<typeof modalAddEmployeeValidationSchema>;
// export type TModalAddDepartmentFormValuesOuput = z.output<typeof modalAddEmployeeValidationSchema>;
export type TModalAddDepartmentFormValues = z.infer<typeof modalAddDepartmentValidationSchema>;