// Quita tildes y pasa a minúsculas sin cambiar la longitud del texto,
// para poder resaltar la coincidencia en el texto original.
export const fold = (value) =>
  Array.from(String(value))
    .map((char) => char.normalize('NFD')[0].toLowerCase())
    .join('')

export const plural = (count, one, many) => `${count} ${count === 1 ? one : many}`
