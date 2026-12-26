/** 문구에서 강조 표시(**…**)를 걷어 낸 일반 텍스트. 메타 설명처럼 꾸밈 없이 써야 할 곳에 쓴다 */
export function stripEmphasis(text: string): string {
  return text.replace(/\*\*(.+?)\*\*/g, "$1");
}
