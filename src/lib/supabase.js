import { createClient } from '@supabase/supabase-js'

// Supabase 접속 부품. 주소와 키는 .env.local 에서 읽는다. (코드에는 값을 쓰지 않는다)
const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

function connect() {
  try {
    return createClient(url, key)
  } catch (error) {
    // 값이 없거나 주소 모양이 틀려도 사이트 전체가 멈추지 않게 한다
    console.error('Supabase 접속 준비 실패: .env.local 의 주소와 키를 확인하세요.', error)
    return null
  }
}

// 접속할 수 없으면 null
export const supabase = connect()
