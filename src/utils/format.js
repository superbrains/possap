export const currency = (n) =>
  '₦' + Number(n).toLocaleString('en-NG', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

export const fmtDate = (d) =>
  new Date(d).toLocaleDateString('en-NG', { day: '2-digit', month: 'short', year: 'numeric' })

export const fmtDateShort = (d) =>
  new Date(d).toLocaleDateString('en-NG', { day: '2-digit', month: 'short' })

export const fmtNumber = (n) =>
  Number(n).toLocaleString('en-NG')

export const truncate = (str, len = 32) =>
  str && str.length > len ? str.slice(0, len) + '…' : str
