const { src, dest, watch, series, parallel } = require('gulp');
const sass = require('gulp-sass')(require('sass'));
const cleanCSS = require('gulp-clean-css');
const rename = require('gulp-rename');
const terser = require('gulp-terser');
const fileInclude = require('gulp-file-include');
const browserSync = require('browser-sync').create();

const paths = {
  html: {
    src: ['src/**/*.html', '!src/components/**/*.html'],
    watch: 'src/**/*.html',
    dest: 'dist/'
  },
  styles: {
    src: 'src/scss/main.scss',
    watch: 'src/scss/**/*.scss',
    dest: 'dist/css/'
  },
  scripts: {
    src: 'src/js/**/*.js',
    dest: 'dist/js/'
  },
  images: {
    src: 'src/imgs/**/*',
    dest: 'dist/imgs/'
  },
  bootstrap: {
    css: 'node_modules/bootstrap/dist/css/bootstrap.min.css',
    js: 'node_modules/bootstrap/dist/js/bootstrap.bundle.min.js'
  }
};

function html() {
  return src(paths.html.src)
    .pipe(fileInclude({ prefix: '@@', basepath: '@file' }))
    .pipe(dest(paths.html.dest))
    .pipe(browserSync.stream());
}

function styles() {
  return src(paths.styles.src)
    .pipe(sass().on('error', sass.logError))
    .pipe(cleanCSS())
    .pipe(rename('index.min.css'))
    .pipe(dest(paths.styles.dest))
    .pipe(browserSync.stream());
}

function scripts() {
  return src(paths.scripts.src)
    .pipe(terser())
    .pipe(rename({ suffix: '.min' }))
    .pipe(dest(paths.scripts.dest))
    .pipe(browserSync.stream());
}

function images() {
  return src(paths.images.src, { encoding: false })
    .pipe(dest(paths.images.dest))
    .pipe(browserSync.stream());
}

function copyBootstrapCss() {
  return src(paths.bootstrap.css).pipe(dest('dist/css/'));
}

function copyBootstrapJs() {
  return src(paths.bootstrap.js).pipe(dest('dist/js/'));
}

function serve() {
  browserSync.init({
    server: { baseDir: 'dist/' }
  });
  watch(paths.html.watch, html);
  watch(paths.styles.watch, styles);
  watch(paths.scripts.src, scripts);
  watch(paths.images.src, images);
}

const build = series(
  parallel(html, styles, scripts, images, copyBootstrapCss, copyBootstrapJs)
);

exports.html = html;
exports.styles = styles;
exports.scripts = scripts;
exports.images = images;
exports.copyBootstrapCss = copyBootstrapCss;
exports.copyBootstrapJs = copyBootstrapJs;
exports.build = build;
exports.default = series(build, serve);