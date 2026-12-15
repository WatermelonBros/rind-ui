// A controlled Prompt Input keeps the caret where the user types (real keys, real engine): the Root renders the
// value of this render's props, so React never writes a stale value back to the textarea.
import { PromptInput } from "@rind-ui/react"
import { render, screen } from "@testing-library/react"
import { useState } from "react"
import { describe, expect, it } from "vitest"
import { userEvent } from "vitest/browser"

function Controlled() {
  const [value, setValue] = useState("")
  return (
    <PromptInput.Root value={value} onValueChange={setValue} onSubmit={() => {}}>
      <PromptInput.Label>Message</PromptInput.Label>
      <PromptInput.Textarea />
      <PromptInput.Submit />
    </PromptInput.Root>
  )
}

const box = () => screen.getByRole("textbox", { name: "Message" }) as HTMLTextAreaElement

describe("Prompt Input controlled", () => {
  it("typing in the middle of the text keeps the caret there", async () => {
    render(<Controlled />)
    await userEvent.click(box())
    await userEvent.keyboard("abcdef{ArrowLeft}{ArrowLeft}{ArrowLeft}XY")
    await expect.poll(() => box().value).toBe("abcXYdef")
    expect(box().selectionStart).toBe(5)
  })
})
