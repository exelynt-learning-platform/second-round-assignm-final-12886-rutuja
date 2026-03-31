import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'

const OPENAI_API_URL = 'https://api.openai.com/v1/chat/completions'
const OPENAI_MODEL = import.meta.env.VITE_OPENAI_MODEL ?? 'gpt-3.5-turbo'

const toOpenAIMessages = (messages) =>
  messages.map((message) => ({
    role: message.role,
    content: message.content,
  }))

const createMessage = (role, content) => ({
  id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
  role,
  content,
  createdAt: new Date().toISOString(),
})

const initialState = {
  messages: [],
  loading: false,
  error: null,
}

export const sendMessage = createAsyncThunk(
  'chat/sendMessage',
  async (input, { getState, rejectWithValue }) => {
    const apiKey = import.meta.env.VITE_OPENAI_API_KEY

    const state = getState()
    const conversation = toOpenAIMessages(state.chat.messages)

    try {
      const response = await fetch(OPENAI_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: OPENAI_MODEL,
          messages: [...conversation, { role: 'user', content: input }],
        }),
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => null)
        const message =
          errorData?.error?.message ??
          `Request failed with status ${response.status}.`
        return rejectWithValue(message)
      }

      const data = await response.json()
      const assistantText = data?.choices?.[0]?.message?.content?.trim()

      if (!assistantText) {
        return rejectWithValue('The API returned an empty response.')
      }

      return createMessage('assistant', assistantText)
    } catch {
      return rejectWithValue(
        'Network error while contacting OpenAI. Check your connection and try again.',
      )
    }
  },
)

const chatSlice = createSlice({
  name: 'chat',
  initialState,
  reducers: {
    addUserMessage: (state, action) => {
      state.messages.push(createMessage('user', action.payload))
      state.error = null
    },
    clearError: (state) => {
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(sendMessage.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(sendMessage.fulfilled, (state, action) => {
        state.loading = false
        state.messages.push(action.payload)
      })
      .addCase(sendMessage.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload ?? 'Something went wrong.'
      })
  },
})

export const { addUserMessage, clearError } = chatSlice.actions
export default chatSlice.reducer

