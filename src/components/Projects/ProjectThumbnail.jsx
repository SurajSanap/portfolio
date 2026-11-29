import { useTheme } from 'styled-components';

function ProjectThumbnail({ project }) {
  const theme = useTheme();
  const themeId = theme?.id ?? 'default';
  const src = project.thumbnail
    ? `${process.env.PUBLIC_URL ?? ''}/project-thumbnails/${themeId}/${project.thumbnail}.jpg`
    : project.image;

  return (
    <img
      src={src}
      alt=""
      width={project.thumbnail ? 864 : undefined}
      height={project.thumbnail ? 288 : undefined}
      loading="lazy"
      decoding="async"
    />
  );
}

export default ProjectThumbnail;
