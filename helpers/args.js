const getArgs = (args) => {
  const res = {}
  const [, , ...rest] = args

  for (let i = 0; i < rest.length; i++) {
    const value = rest[i]

    if (value.startsWith('-')) {
      const key = value.replace(/^-+/, '')
      const nextValue = rest[i + 1]

      if (nextValue && !nextValue.startsWith('-')) {
        const parsedValue = isNaN(nextValue) ? nextValue : Number(nextValue)
        res[key] = parsedValue
        i++
      } else {
        res[key] = true
      }
    }
  }

  return res
}

export { getArgs }
