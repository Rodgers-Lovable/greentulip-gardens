// +254781289226 -> +254 781 289 226
export const formatPhone = (phone: string) =>
  phone.replace(/^(\+\d{3})(\d{3})(\d{3})(\d{3})$/, "$1 $2 $3 $4");
