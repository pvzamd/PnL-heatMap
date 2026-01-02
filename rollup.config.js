import resolve from '@rollup/plugin-node-resolve';
import commonjs from '@rollup/plugin-commonjs';
import terser from '@rollup/plugin-terser';
import postcss from 'rollup-plugin-postcss';

export default {
  input: 'src/index.js',
  output: [
    {
      file: 'dist/PnL-heatMap.esm.js',
      format: 'esm'
    },
    {
      file: 'dist/PnL-heatMap.umd.js',
      format: 'umd',
      name: 'PnLHeatMap',
      exports: 'named'
    },
    {
      file: 'dist/PnL-heatMap.min.js',
      format: 'umd',
      name: 'PnLHeatMap',
      exports: 'named',
      plugins: [terser()]
    }
  ],
  plugins: [
    resolve(),
    commonjs(),
    postcss({
      extract: true,      // ⬅️ generates separate CSS file
      minimize: true
    })
  ]
};
