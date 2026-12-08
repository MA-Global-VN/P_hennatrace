import { GRID_COLUMNS, GRID_ROWS, gridLines, gridPathData } from '../grid';
import { composeMockSvg, LINE_COLORS, MOCK_STEP_COUNT, MOCK_VIEWBOX } from '../mockDesign';

describe('symmetry grid', () => {
  const lines = gridLines({ width: 300, height: 400 });
  it('has the 6×8 cells, both axes and a border', () => {
    expect(lines.filter((l) => l.axis)).toHaveLength(2);
    expect(lines).toHaveLength(GRID_COLUMNS - 1 + GRID_ROWS - 1 + 4);
  });
  it('axes go through the centre', () => {
    const v = lines.find((l) => l.axis && l.x1 === l.x2)!;
    const h = lines.find((l) => l.axis && l.y1 === l.y2)!;
    expect(v.x1).toBe(150);
    expect(h.y1).toBe(200);
  });
  it('odd counts still get centre axes', () => {
    expect(gridLines({ width: 10, height: 10 }, 3, 5).filter((l) => l.axis)).toHaveLength(2);
  });
  it('path data', () => {
    const p = gridPathData({ width: 300, height: 400 });
    expect(p.axes).toBe('M150 0L150 400M0 200L300 200');
    expect(p.fine.startsWith('M50 0L50 400')).toBe(true);
  });
});

describe('mock design (stand-in for 2B composeSvg)', () => {
  it('step 1 = one group, current colour, no dimmed group', () => {
    const svg = composeMockSvg(1, { color: LINE_COLORS.white });
    expect(svg).toContain(`viewBox="0 0 ${MOCK_VIEWBOX.width} ${MOCK_VIEWBOX.height}"`);
    expect(svg).toContain('stroke="#FFFFFF"');
    expect(svg.match(/<g/g)).toHaveLength(2);
    expect(svg).not.toContain('opacity=');
  });
  it('later steps dim earlier ones', () => {
    const svg = composeMockSvg(3, { color: LINE_COLORS.black, prevOpacity: 0.5 });
    expect(svg.match(/opacity="0.5"/g)).toHaveLength(2);
  });
  it('All = every step full', () => {
    const svg = composeMockSvg('all', { color: LINE_COLORS.henna });
    expect(svg).not.toContain('opacity=');
    expect(svg.match(/<path/g)).toHaveLength(MOCK_STEP_COUNT);
  });
  it('clamps the step', () => {
    expect(composeMockSvg(99, { color: '#000' })).toBe(composeMockSvg(MOCK_STEP_COUNT, { color: '#000' }));
    expect(composeMockSvg(0, { color: '#000' })).toBe(composeMockSvg(1, { color: '#000' }));
  });
});
