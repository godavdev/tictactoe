"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useRouter } from "next/navigation"
import { Controller, useForm } from "react-hook-form"
import z from "zod"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { usePlayerContext } from "../contexts/player-context"

const formSchema = z.object({
  name: z
    .string()
    .min(3, "Username must be at least 3 characters.")
    .max(10, "Username must be at most 10 characters.")
    .regex(
      /^[a-zA-Z0-9_]+$/,
      "Username can only contain letters, numbers, and underscores.",
    ),
})

const FORM_ID = "create-room-form"

export const CreateRoomForm = () => {
  const form = useForm({
    // @ts-expect-error - zodResolver is not typed correctly
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
    },
  })

  const { setName } = usePlayerContext()
  const router = useRouter()

  const onSubmit = form.handleSubmit((values) => {
    setName(values.name)
    const roomId = crypto.randomUUID().split("-")[0]
    router.push(`/tictactoe/${roomId}`)
  })

  return (
    <Card className="w-full sm:max-w-md">
      <CardHeader>
        <CardTitle>New game</CardTitle>
        <CardDescription>Create a new game room.</CardDescription>
      </CardHeader>
      <CardContent>
        <form
          id={FORM_ID}
          onSubmit={onSubmit}
        >
          <FieldGroup>
            <Controller
              control={form.control}
              name="name"
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={`${FORM_ID}-${field.name}`}>
                    Name
                  </FieldLabel>
                  <Input
                    {...field}
                    aria-invalid={fieldState.invalid}
                    autoComplete="name"
                    id={`${FORM_ID}-${field.name}`}
                    placeholder="David"
                  />
                  <FieldDescription>
                    This is your public display name
                  </FieldDescription>
                  {fieldState.invalid && (
                    <FieldError
                      errors={[
                        fieldState.error,
                      ]}
                    />
                  )}
                </Field>
              )}
            />
          </FieldGroup>
        </form>
      </CardContent>
      <CardFooter>
        <Field orientation="responsive">
          <Button
            form={FORM_ID}
            type="submit"
          >
            Create Room
          </Button>
        </Field>
      </CardFooter>
    </Card>
  )
}
