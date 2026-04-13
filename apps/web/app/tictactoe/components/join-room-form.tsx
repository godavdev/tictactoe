"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useRouter, useSearchParams } from "next/navigation"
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
  roomId: z.string(),
})

const FORM_ID = "join-room-form"

export const JoinRoomForm = () => {
  const router = useRouter()
  const { setName } = usePlayerContext()
  const searchParams = useSearchParams()
  const roomId = searchParams.get("roomId") ?? ""

  const form = useForm({
    // @ts-expect-error - zodResolver is not typed correctly
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      roomId,
    },
  })

  const onSubmit = form.handleSubmit((values) => {
    setName(values.name)
    const roomId = values.roomId
    router.push(`/tictactoe/${roomId}`)
  })

  const moveToCreate = () => {
    router.push("/tictactoe")
  }

  return (
    <Card className="w-full sm:max-w-md">
      <CardHeader>
        <CardTitle>Join game</CardTitle>
        <CardDescription>Join an existing game room.</CardDescription>
      </CardHeader>
      <CardContent>
        <form
          id={FORM_ID}
          onSubmit={onSubmit}
        >
          <FieldGroup>
            {!roomId && (
              <Controller
                control={form.control}
                name="roomId"
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor={`${FORM_ID}-${field.name}`}>
                      Room ID
                    </FieldLabel>
                    <Input
                      {...field}
                      aria-invalid={fieldState.invalid}
                      autoComplete="room-id"
                      id={`${FORM_ID}-${field.name}`}
                      placeholder="abcdef12"
                    />
                    <FieldDescription>
                      This is the unique ID of the game room you want to join.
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
            )}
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
            Join Room
          </Button>
          <Button
            onClick={moveToCreate}
            type="button"
            variant={"outline"}
          >
            Create Room
          </Button>
        </Field>
      </CardFooter>
    </Card>
  )
}
